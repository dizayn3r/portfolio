// Flutter in Production series, Part 3. Content only: the title, date and other details are in ./index.js.
import { DioPipelineDiagram } from "./diagrams/flutterDiagrams";

const dioDart = `Dio createDio(String baseUrl, TokenStorage tokens) {
  final dio = Dio(BaseOptions(
    baseUrl: baseUrl,
    connectTimeout: const Duration(seconds: 10),
    receiveTimeout: const Duration(seconds: 20),
    headers: {'Accept': 'application/json'},
  ));

  dio.interceptors.addAll([
    AuthInterceptor(dio, tokens),
    RetryInterceptor(dio: dio, retries: 2),
    if (kDebugMode) LogInterceptor(requestBody: true, responseBody: true),
  ]);
  return dio;
}`;

const authDart = `class AuthInterceptor extends QueuedInterceptor {
  AuthInterceptor(this._dio, this._tokens);

  final Dio _dio;
  final TokenStorage _tokens;

  @override
  void onRequest(RequestOptions options, RequestInterceptorHandler handler) async {
    final token = await _tokens.accessToken;
    if (token != null) options.headers['Authorization'] = 'Bearer $token';
    handler.next(options);
  }

  @override
  void onError(DioException err, ErrorInterceptorHandler handler) async {
    final alreadyRetried = err.requestOptions.extra['retried'] == true;
    if (err.response?.statusCode != 401 || alreadyRetried) return handler.next(err);

    try {
      final newToken = await _tokens.refresh(); // one refresh, even for 5 parallel 401s
      final retry = err.requestOptions
        ..headers['Authorization'] = 'Bearer $newToken'
        ..extra['retried'] = true;
      handler.resolve(await _dio.fetch(retry));
    } catch (_) {
      await _tokens.clear(); // refresh failed: send the user to login
      handler.next(err);
    }
  }
}`;

const resultDart = `sealed class Result<T> {
  const Result();
}

final class Success<T> extends Result<T> {
  const Success(this.value);
  final T value;
}

final class Failure<T> extends Result<T> {
  const Failure(this.failure);
  final AppFailure failure;
}`;

const failureDart = `sealed class AppFailure {
  const AppFailure(this.message);
  final String message;
}

final class NoConnection extends AppFailure {
  const NoConnection() : super('No internet connection. Check your network and try again.');
}

final class ServerError extends AppFailure {
  const ServerError(int? code) : super('Something went wrong on our side (\${code ?? 'unknown'}).');
}

final class Unauthorized extends AppFailure {
  const Unauthorized() : super('Your session has expired. Please sign in again.');
}

AppFailure failureFromDio(DioException e) => switch (e.type) {
  DioExceptionType.connectionError || DioExceptionType.connectionTimeout => const NoConnection(),
  DioExceptionType.badResponse when e.response?.statusCode == 401 => const Unauthorized(),
  _ => ServerError(e.response?.statusCode),
};`;

const modelDart = `@freezed
class InspectionModel with _$InspectionModel {
  const factory InspectionModel({
    required String id,
    @JsonKey(name: 'vehicle_no') required String vehicleNo,
    @JsonKey(name: 'tread_depth_mm') required double treadDepthMm,
  }) = _InspectionModel;

  factory InspectionModel.fromJson(Map<String, dynamic> json) =>
      _$InspectionModelFromJson(json);
}

extension on InspectionModel {
  Inspection toEntity() => Inspection(id: id, vehicleNo: vehicleNo, treadDepthMm: treadDepthMm);
}`;

const post = {
    blocks: [
        { type: "p", text: "Almost every bug report that says \"the app is stuck\" or \"it logged me out\" comes from the networking layer. Timeouts, expired tokens, flaky mobile connections and unexpected JSON all happen daily in production. This part builds a networking layer that handles them in one place, so screens don't have to." },

        { type: "h2", text: "One configured client" },
        { type: "p", text: "Create Dio once, with sensible timeouts and interceptors, and inject it everywhere. Never call Dio() inside a repository." },
        { type: "code", lang: "dart", code: dioDart },

        { type: "h2", text: "The interceptor pipeline" },
        { type: "figure", Diagram: DioPipelineDiagram, caption: "Every request passes through the same interceptors. A 401 triggers one token refresh and a single retry." },
        { type: "p", text: "Interceptors are where cross-cutting concerns belong: adding auth headers, retrying, logging, and reporting errors to crash analytics. Each one does one job." },

        { type: "h2", text: "Refreshing tokens safely" },
        { type: "p", text: "The classic bug: five requests fail with 401 at the same moment, five token refreshes start, and four of them invalidate each other. QueuedInterceptor fixes this by handling errors one at a time, so only the first 401 refreshes and the rest reuse the new token:" },
        { type: "code", lang: "dart", code: authDart },
        { type: "p", text: "Mark retried requests so a second 401 doesn't loop forever, and clear the session when the refresh itself fails." },

        { type: "h2", text: "Retry only what's safe" },
        { type: "p", text: "Retry timeouts and connection errors on GET requests, with a short backoff (for example 1s, then 3s). Don't automatically retry POST requests that create things, or a flaky connection can create two orders. If the backend supports idempotency keys, send one with each write and retries become safe." },

        { type: "h2", text: "Typed JSON models" },
        { type: "p", text: "Parse JSON into data-layer models with freezed and json_serializable, then convert them to domain entities. The API's snake_case names and nullable fields stay out of your business logic:" },
        { type: "code", lang: "dart", code: modelDart },

        { type: "h2", text: "Errors as values" },
        { type: "p", text: "Instead of throwing exceptions through the layers, repositories return a Result that's either a success or a typed failure:" },
        { type: "code", lang: "dart", code: resultDart },
        { type: "p", text: "Then map transport errors to a small set of failures that mean something to users:" },
        { type: "code", lang: "dart", code: failureDart },
        { type: "p", text: "Blocs switch over the failure type: NoConnection shows a retry button, Unauthorized sends the user to login, and ServerError is reported to crash analytics." },

        { type: "h2", text: "Checklist" },
        { type: "ul", items: [
            [null, "One Dio instance, created in the DI setup with timeouts."],
            [null, "Auth handled by a QueuedInterceptor with one refresh at a time."],
            [null, "Retries only for safe, idempotent requests."],
            [null, "Logging only in debug builds, and never log tokens or personal data."],
            [null, "Repositories return Result, never raw DioException."],
        ] },

        { type: "p", text: "In Part 4 we'll make the app keep working without a connection, with local storage, caching and background sync." },
    ],
};

export default post;
