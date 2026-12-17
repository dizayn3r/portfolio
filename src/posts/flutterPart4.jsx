// Flutter in Production series, Part 4. Content only: the title, date and other details are in ./index.js.
import { OfflineFirstDiagram } from "./diagrams/flutterDiagrams";

const driftDart = `class Inspections extends Table {
  TextColumn get id => text()();
  TextColumn get vehicleNo => text()();
  RealColumn get treadDepthMm => real()();
  DateTimeColumn get updatedAt => dateTime()();

  @override
  Set<Column> get primaryKey => {id};
}

@DriftDatabase(tables: [Inspections, PendingWrites])
class AppDatabase extends _$AppDatabase {
  AppDatabase(super.e);

  @override
  int get schemaVersion => 1;

  Stream<List<Inspection>> watchInspections(String vehicleNo) =>
      (select(inspections)..where((t) => t.vehicleNo.equals(vehicleNo)))
          .watch()
          .map((rows) => rows.map((r) => r.toEntity()).toList());
}`;

const repoDart = `class InspectionRepositoryImpl implements InspectionRepository {
  InspectionRepositoryImpl(this._db, this._api);

  final AppDatabase _db;
  final InspectionApi _api;

  // The UI always reads from the database...
  @override
  Stream<List<Inspection>> watchInspections(String vehicleNo) {
    _refresh(vehicleNo); // ...while fresh data is fetched in the background
    return _db.watchInspections(vehicleNo);
  }

  Future<void> _refresh(String vehicleNo) async {
    try {
      final remote = await _api.fetchInspections(vehicleNo);
      await _db.upsertInspections(remote); // the stream emits the new rows automatically
    } on DioException {
      // Offline: keep showing cached data. The UI can show a "last updated" time.
    }
  }
}`;

const queueDart = `Future<void> submitInspection(Inspection inspection) async {
  await _db.transaction(() async {
    await _db.upsertInspection(inspection);               // show it immediately
    await _db.enqueueWrite(PendingWrite.create(inspection)); // and remember to send it
  });
  _syncService.trigger();
}

// SyncService: runs on startup, on reconnect, and periodically via workmanager
Future<void> flush() async {
  for (final write in await _db.pendingWrites()) {
    try {
      await _api.submit(write.payload, idempotencyKey: write.id);
      await _db.removePendingWrite(write.id);
    } on DioException catch (e) {
      if (isPermanentError(e)) await _db.markFailed(write.id); // show it to the user
      break; // transient error: try again later, keep the order
    }
  }
}`;

const connectivityDart = `Connectivity().onConnectivityChanged.listen((results) {
  if (!results.contains(ConnectivityResult.none)) syncService.trigger();
});`;

const post = {
    blocks: [
        { type: "p", text: "Field apps don't get good connections. Inspectors work in basements, warehouses and highways, and an app that shows a spinner whenever the signal drops is an app that doesn't get used. Offline-first means the app works without a connection and syncs when one appears." },

        { type: "h2", text: "The local database is the source of truth" },
        { type: "figure", Diagram: OfflineFirstDiagram, caption: "The UI only reads from the local database. The repository keeps it in sync with the API in the background." },
        { type: "p", text: "The big shift: screens never wait for the network. They watch the local database, which always has something to show. The repository fetches from the API in the background and writes results into the database, and the UI updates automatically because it's watching a stream." },

        { type: "h2", text: "Choosing storage" },
        { type: "ul", items: [
            ["shared_preferences", "small settings and flags only. Not for lists of records."],
            ["flutter_secure_storage", "tokens and secrets, stored in the Keychain and Keystore."],
            ["Hive or Isar", "fast key-value and object storage. Good for caches without complex queries."],
            ["drift (SQLite)", "relational data, joins, migrations and reactive queries. My default for offline-first apps."],
        ] },

        { type: "h2", text: "Reactive reads with drift" },
        { type: "code", lang: "dart", code: driftDart },
        { type: "p", text: "watch() returns a stream that emits again whenever the underlying rows change, whoever changed them." },

        { type: "h2", text: "Stale-while-revalidate" },
        { type: "p", text: "Show cached data immediately and refresh it in the background:" },
        { type: "code", lang: "dart", code: repoDart },
        { type: "p", text: "The bloc subscribes with emit.forEach, so it doesn't need to know whether data came from the cache or the network. Store an updatedAt time so the UI can say \"Last updated 2 hours ago\" when offline." },

        { type: "h2", text: "Writing offline: the outbox pattern" },
        { type: "p", text: "Reads are the easy half. For writes, save locally first and queue the request, in one transaction so they can't get out of step:" },
        { type: "code", lang: "dart", code: queueDart },
        { type: "ul", items: [
            ["Idempotency keys", "each queued write has an ID the server uses to ignore duplicates, so retrying is always safe."],
            ["Keep the order", "stop at the first transient error rather than skipping ahead, or a later update can arrive before the create."],
            ["Surface failures", "permanent errors such as validation failures need to be shown to the user, not silently retried forever."],
        ] },

        { type: "h2", text: "Triggering sync" },
        { type: "p", text: "Run the sync on app start, when connectivity returns, and periodically in the background with workmanager:" },
        { type: "code", lang: "dart", code: connectivityDart },
        { type: "p", text: "Connectivity only tells you there's a network interface, not that the internet works, so always treat a failed request as \"try again later\" rather than trusting the connectivity status." },

        { type: "h2", text: "Conflicts" },
        { type: "p", text: "When two devices edit the same record offline, someone has to win. Last-write-wins using server timestamps is enough for most apps. For data where losing an edit matters, store a version number per record and have the server reject stale updates, then show the user both versions." },

        { type: "h2", text: "Migrations" },
        { type: "p", text: "Once an offline app is installed, its database lives on thousands of devices. Every schema change needs a migration, and you should test migrations from every old schema version. drift can generate schema snapshots and tests for exactly this." },

        { type: "p", text: "In Part 5 we'll look at navigation with go_router: typed routes, deep links, auth redirects and bottom navigation that keeps its state." },
    ],
};

export default post;
