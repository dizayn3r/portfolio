// Flutter Under the Hood series, Part 4. Content only: the title, date and other details are in ./index.js.
import { PaintPipelineDiagram } from "./diagrams/flutterInternalsDiagrams";

const painterDart = `class FuelChartPainter extends CustomPainter {
  FuelChartPainter({required this.points, required this.progress, required this.color})
      : super(repaint: progress); // repaint when the animation ticks, without rebuilding

  final List<double> points;        // litres per 100km, one per day
  final Animation<double> progress; // 0 → 1, draws the line in
  final Color color;

  @override
  void paint(Canvas canvas, Size size) {
    if (points.length < 2) return;
    final maxY = points.reduce(math.max);
    final dx = size.width / (points.length - 1);

    Offset at(int i) => Offset(i * dx, size.height - (points[i] / maxY) * size.height);

    final path = Path()..moveTo(at(0).dx, at(0).dy);
    for (var i = 1; i < points.length; i++) {
      final prev = at(i - 1), curr = at(i);
      final midX = (prev.dx + curr.dx) / 2;
      path.cubicTo(midX, prev.dy, midX, curr.dy, curr.dx, curr.dy); // smooth curve
    }

    // Draw only the visible part of the path, for the animation.
    final metric = path.computeMetrics().first;
    final visible = metric.extractPath(0, metric.length * progress.value);

    canvas.drawPath(
      visible,
      Paint()
        ..color = color
        ..style = PaintingStyle.stroke
        ..strokeWidth = 2.5
        ..strokeCap = StrokeCap.round,
    );
  }

  @override
  bool shouldRepaint(FuelChartPainter old) => old.points != points || old.color != color;
}`;

const usageDart = `RepaintBoundary( // the chart repaints on its own layer
  child: CustomPaint(
    size: const Size.fromHeight(180),
    painter: FuelChartPainter(
      points: vehicle.fuelHistory,
      progress: _controller,
      color: Theme.of(context).colorScheme.primary,
    ),
  ),
);`;

const hitTestDart = `// Make the chart interactive: find the nearest point to a tap.
GestureDetector(
  onTapDown: (details) {
    final box = context.findRenderObject() as RenderBox;
    final local = box.globalToLocal(details.globalPosition);
    final index = (local.dx / (box.size.width / (points.length - 1))).round();
    setState(() => _selected = index.clamp(0, points.length - 1));
  },
  child: CustomPaint(painter: FuelChartPainter(/* ... */, selected: _selected)),
);`;

const semanticsDart = `@override
SemanticsBuilderCallback get semanticsBuilder => (Size size) => [
      CustomPainterSemantics(
        rect: Offset.zero & size,
        properties: SemanticsProperties(
          label: 'Fuel use over \${points.length} days, latest \${points.last.toStringAsFixed(1)} litres per 100 km',
          textDirection: TextDirection.ltr,
        ),
      ),
    ];`;

const post = {
    blocks: [
        { type: "p", text: "Sooner or later, a design calls for something no widget provides: a gauge, a custom chart, a signature pad, a route on a schematic map. CustomPainter gives you a canvas and full control. In this post we'll build an animated fuel-usage chart for a fleet dashboard, and look at how painting works under the hood." },

        { type: "h2", text: "How a frame is produced" },
        { type: "figure", Diagram: PaintPipelineDiagram, caption: "Each frame runs build, layout and paint, then composites layers on the raster thread. A RepaintBoundary gives a widget its own layer, so repainting it doesn't repaint its neighbours." },
        { type: "p", text: "After build and layout, Flutter walks the render tree and asks each render object to paint onto a canvas. Painting records drawing commands into layers; the raster thread then turns those layers into pixels. CustomPaint is a render object that hands its canvas to your painter." },

        { type: "h2", text: "The painter" },
        { type: "code", lang: "dart", code: painterDart },
        { type: "ul", items: [
            ["repaint", "passing the animation as repaint makes the painter repaint on every tick without rebuilding any widgets."],
            ["shouldRepaint", "return true only when the data that affects the drawing changed."],
            ["Paths", "build shapes with Path, then draw them once; it's much faster than many small draw calls."],
            ["Paint objects", "for painters that repaint often, create Paint objects once and reuse them."],
        ] },

        { type: "h2", text: "Using it" },
        { type: "code", lang: "dart", code: usageDart },
        { type: "p", text: "The RepaintBoundary matters. Without it, an animated chart can force the whole screen around it to repaint every frame. Check with the \"Highlight repaints\" option in DevTools: each layer flashes a different color when it repaints." },

        { type: "h2", text: "Interaction" },
        { type: "p", text: "CustomPaint doesn't handle gestures itself. Wrap it in a GestureDetector, convert the tap to local coordinates and work out which point was hit:" },
        { type: "code", lang: "dart", code: hitTestDart },

        { type: "h2", text: "Accessibility" },
        { type: "p", text: "A custom painting is invisible to screen readers unless you describe it. Override semanticsBuilder, or wrap the CustomPaint in a Semantics widget:" },
        { type: "code", lang: "dart", code: semanticsDart },

        { type: "h2", text: "When to go further" },
        { type: "ul", items: [
            ["Charts", "for standard charts, a package like fl_chart saves time. Paint your own when the design is unusual or performance matters."],
            ["Shaders", "FragmentProgram lets you run GLSL shaders for effects like gradients that animate across thousands of pixels."],
            ["RenderObject", "when you need custom layout as well as painting, write your own render object. That's the topic of the next post."],
        ] },
        { type: "p", text: "Next: Flutter's layout protocol. Constraints go down, sizes go up, and why that explains every overflow error." },
    ],
};

export default post;
