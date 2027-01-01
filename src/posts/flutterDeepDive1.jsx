// Flutter Deep Dives series, Part 1. Content only: the title, date and other details are in ./index.js.
import { AnimationChoiceDiagram } from "./diagrams/flutterDeepDiveDiagrams";

const implicitDart = `class StatusChip extends StatelessWidget {
  const StatusChip({super.key, required this.ok});
  final bool ok;

  @override
  Widget build(BuildContext context) {
    // Change ok, and color, padding and radius animate on their own.
    return AnimatedContainer(
      duration: const Duration(milliseconds: 250),
      curve: Curves.easeOutCubic,
      padding: EdgeInsets.symmetric(horizontal: ok ? 12 : 16, vertical: 6),
      decoration: BoxDecoration(
        color: ok ? Colors.green.shade100 : Colors.red.shade100,
        borderRadius: BorderRadius.circular(ok ? 8 : 20),
      ),
      child: AnimatedSwitcher(
        duration: const Duration(milliseconds: 200),
        child: Text(ok ? 'Passed' : 'Needs attention', key: ValueKey(ok)),
      ),
    );
  }
}`;

const explicitDart = `class PulseDot extends StatefulWidget {
  const PulseDot({super.key});
  @override
  State<PulseDot> createState() => _PulseDotState();
}

class _PulseDotState extends State<PulseDot> with SingleTickerProviderStateMixin {
  late final AnimationController _controller = AnimationController(
    vsync: this, // pauses when the widget is off screen
    duration: const Duration(milliseconds: 1200),
  )..repeat(reverse: true);

  late final Animation<double> _scale =
      Tween(begin: 0.8, end: 1.2).animate(CurvedAnimation(parent: _controller, curve: Curves.easeInOut));

  @override
  void dispose() {
    _controller.dispose(); // always, or the ticker leaks
    super.dispose();
  }

  @override
  Widget build(BuildContext context) => ScaleTransition(
        scale: _scale,
        child: const CircleAvatar(radius: 6, backgroundColor: Colors.green),
      );
}`;

const staggerDart = `// One controller, several Intervals: items slide in one after another.
Animation<Offset> slideFor(int index) => Tween(begin: const Offset(0, 0.3), end: Offset.zero).animate(
      CurvedAnimation(
        parent: _controller,
        curve: Interval(0.1 * index, 0.1 * index + 0.5, curve: Curves.easeOut),
      ),
    );`;

const heroDart = `// List screen
Hero(tag: 'vehicle-\${vehicle.id}', child: VehicleImage(vehicle))

// Detail screen: same tag, Flutter flies the image between them
Hero(tag: 'vehicle-\${vehicle.id}', child: VehicleImage(vehicle, large: true))`;

const reducedMotionDart = `final reduceMotion = MediaQuery.of(context).disableAnimations;
final duration = reduceMotion ? Duration.zero : const Duration(milliseconds: 300);`;

const post = {
    blocks: [
        { type: "p", text: "Good animation makes an app feel fast and understandable: it shows where things came from, what changed and what's happening. Bad animation makes it feel slow. Flutter gives you several animation tools, and most problems come from picking the wrong one. This first Deep Dive is about choosing well and keeping animations smooth." },

        { type: "h2", text: "Pick the simplest tool that works" },
        { type: "figure", Diagram: AnimationChoiceDiagram, caption: "Start at the top. Most UI animations never need more than an implicit animation." },

        { type: "h2", text: "Implicit animations" },
        { type: "p", text: "Implicit widgets animate automatically when a property changes. You give them a duration and a curve, and Flutter handles the rest. They cover most everyday cases: AnimatedContainer, AnimatedOpacity, AnimatedAlign, AnimatedSwitcher and AnimatedSize." },
        { type: "code", lang: "dart", code: implicitDart },
        { type: "p", text: "AnimatedSwitcher cross-fades between two children. Give each child a different key, or Flutter treats them as the same widget and nothing animates. For a custom value, TweenAnimationBuilder animates any number between changes." },

        { type: "h2", text: "Explicit animations" },
        { type: "p", text: "When you need control (repeating, reversing, sequencing, or driving an animation from a gesture), use an AnimationController:" },
        { type: "code", lang: "dart", code: explicitDart },
        { type: "ul", items: [
            ["vsync", "ties the controller to the screen refresh and stops it when the widget isn't visible, which saves battery."],
            ["dispose", "every controller must be disposed. A leaked controller keeps ticking after the screen closes."],
            ["Transitions", "ScaleTransition, FadeTransition and SlideTransition rebuild only themselves, not the whole widget, which keeps animations cheap."],
        ] },

        { type: "h2", text: "Staggered animations" },
        { type: "p", text: "To animate a list of items one after another, use a single controller with an Interval per item, instead of one controller per item:" },
        { type: "code", lang: "dart", code: staggerDart },

        { type: "h2", text: "Hero and page transitions" },
        { type: "p", text: "A Hero animates a widget from one screen to the next. Wrap the same widget on both screens with a matching tag:" },
        { type: "code", lang: "dart", code: heroDart },
        { type: "p", text: "For whole-screen transitions, the animations package provides Material motion patterns such as container transform and shared axis. With go_router (Part 5 of Flutter in Production), set a pageBuilder that returns a CustomTransitionPage." },

        { type: "h2", text: "Rive and Lottie" },
        { type: "p", text: "For complex, designer-made animations (onboarding illustrations, animated empty states, success checkmarks), don't hand-code them. Lottie plays After Effects exports, and Rive adds interactive state machines that react to input. Both keep the animation in the designer's hands." },

        { type: "h2", text: "Keep animations smooth" },
        { type: "ul", items: [
            [null, "Animate transforms and opacity; avoid animating layout-heavy properties on large subtrees every frame."],
            [null, "Pass static parts as the child of AnimatedBuilder so they aren't rebuilt 60 times a second."],
            [null, "Avoid the Opacity widget inside animations; use FadeTransition, which is much cheaper."],
            [null, "Profile in profile mode on a low-end device, as described in Part 7 of Flutter in Production."],
        ] },

        { type: "h2", text: "Respect reduced motion" },
        { type: "p", text: "Some users turn off animations in their phone's accessibility settings because motion makes them feel unwell. Check the setting and skip or shorten decorative animations:" },
        { type: "code", lang: "dart", code: reducedMotionDart },

        { type: "h2", text: "Timing guidelines" },
        { type: "ul", items: [
            ["100–200ms", "small changes like toggles, chips and fades."],
            ["250–350ms", "cards expanding, sheets opening, page transitions."],
            ["Ease out", "for things entering the screen; ease in for things leaving."],
        ] },
        { type: "p", text: "Next in Deep Dives: talking to native Android and iOS code with platform channels, Pigeon and FFI." },
    ],
};

export default post;
