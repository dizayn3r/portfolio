const post = {
    blocks: [
        { type: "p", text: "Adding a map takes ten minutes. Keeping it smooth with thousands of points, protecting the API key and controlling the cost is the real work." },

        { type: "h2", text: "Protect the key first" },
        { type: "p", text: "A Maps key ships inside your app, so assume anyone can extract it. Restrict it in Google Cloud instead of trying to hide it:" },
        { type: "ul", items: [
            ["Restrict by app", "Android package name with SHA-1, and iOS bundle ID."],
            ["Restrict by API", "allow only the Maps SDKs the app uses."],
            ["Separate keys", "one per platform and environment, so you can rotate one alone."],
            ["Set quotas and budget alerts", "a bug in a loop should not become a bill."],
        ] },

        { type: "h2", text: "A map that reacts to state" },
        { type: "code", lang: "dart", code: `class FleetMap extends StatelessWidget {
  const FleetMap({super.key, required this.vehicles, required this.onTap});

  final List<Vehicle> vehicles;
  final ValueChanged<Vehicle> onTap;

  @override
  Widget build(BuildContext context) {
    return GoogleMap(
      initialCameraPosition: const CameraPosition(
        target: LatLng(28.6139, 77.2090),
        zoom: 11,
      ),
      markers: {
        for (final vehicle in vehicles)
          Marker(
            markerId: MarkerId(vehicle.id), // stable id: the marker moves, not flickers
            position: LatLng(vehicle.lat, vehicle.lng),
            rotation: vehicle.heading,
            onTap: () => onTap(vehicle),
          ),
      },
      myLocationButtonEnabled: false,
    );
  }
}` },

        { type: "h2", text: "Too many markers" },
        { type: "p", text: "Maps get slow after a few hundred markers, and users can't read them anyway. Group nearby points into clusters. The simplest method is a grid: round each position to a cell whose size depends on the zoom level." },
        { type: "code", lang: "dart", code: `Map<String, List<Vehicle>> clusterByGrid(List<Vehicle> vehicles, double zoom) {
  final cell = 60 / pow(2, zoom); // degrees; smaller cells as you zoom in
  final clusters = <String, List<Vehicle>>{};
  for (final v in vehicles) {
    final key = '\${(v.lat / cell).floor()}:\${(v.lng / cell).floor()}';
    clusters.putIfAbsent(key, () => []).add(v);
  }
  return clusters;
}` },
        { type: "p", text: "Recalculate when the camera stops moving (onCameraIdle), not on every frame." },

        { type: "h2", text: "Live tracking" },
        { type: "flow", caption: "The app only needs the latest position, not the full history.", steps: [
            ["Vehicle", "GPS every few seconds"],
            ["Backend", "stores the latest point"],
            ["App", "socket or polling"],
            ["Marker", "animates to the new point"],
        ] },
        { type: "ul", items: [
            ["Update on distance, not time", "skip points that moved less than about 10 metres."],
            ["Animate between points", "interpolate the marker over the update interval so it glides."],
            ["Simplify the route line", "thousands of points slow a polyline down. Simplify it before drawing."],
        ] },

        { type: "h2", text: "Location permission that users accept" },
        { type: "ul", items: [
            ["Ask when it makes sense", "at the moment the user taps \"near me\", not at launch."],
            ["Explain first", "one plain sentence before the system prompt."],
            ["Avoid background location", "both stores review it closely. Use it only if the product can't work without it."],
        ] },
    ],
};

export default post;
