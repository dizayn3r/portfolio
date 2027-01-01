const post = {
    blocks: [
        { type: "p", text: "Provider is a thin layer over InheritedWidget. It does two jobs: it passes objects down the tree, and it rebuilds widgets when they change. For small and medium apps that is often all you need." },

        { type: "h2", text: "A notifier worth copying" },
        { type: "code", lang: "dart", code: `class CartModel extends ChangeNotifier {
  final Map<String, int> _items = {};

  Map<String, int> get items => Map.unmodifiable(_items);
  int get count => _items.values.fold(0, (sum, quantity) => sum + quantity);

  void add(String productId) {
    _items.update(productId, (q) => q + 1, ifAbsent: () => 1);
    notifyListeners();
  }

  void remove(String productId) {
    if (_items.remove(productId) == null) return; // nothing changed, no rebuild
    notifyListeners();
  }
}` },
        { type: "p", text: "State is private, readers get an unmodifiable view, and listeners are only told when something really changed." },

        { type: "h2", text: "watch, read and select" },
        { type: "table", head: ["Call", "Rebuilds", "Use it in"], rows: [
            ["context.watch", "On every change", "build, when you need the whole object"],
            ["context.select", "Only when the selected value changes", "build, when you need one field"],
            ["context.read", "Never", "Callbacks such as onPressed"],
        ] },
        { type: "code", lang: "dart", code: `class CartBadge extends StatelessWidget {
  const CartBadge({super.key});

  @override
  Widget build(BuildContext context) {
    final count = context.select((CartModel cart) => cart.count);
    return Badge(label: Text('$count'), child: const Icon(Icons.shopping_cart));
  }
}` },

        { type: "h2", text: "Common mistakes" },
        { type: "ul", items: [
            ["Creating the object inside value", "ChangeNotifierProvider.value is for an object that already exists. Use create for a new one, so that it gets disposed."],
            ["Calling read inside build", "the widget won't update. Use watch or select."],
            ["One giant AppState", "every change rebuilds everything. Split it by feature."],
            ["Notifying after dispose", "check that the object is still alive after an await."],
        ] },

        { type: "h2", text: "Provider compared with BLoC" },
        { type: "ul", items: [
            ["Provider", "less code, quick to learn, and state can change from any method."],
            ["BLoC", "more structure, every change is a named event or method with a new immutable state, so it is easier to trace and test in a team."],
        ] },

        { type: "h2", text: "Signs you've outgrown it" },
        { type: "ul", items: [
            ["Notifiers that call each other", "the order of updates becomes hard to follow."],
            ["Booleans that contradict each other", "isLoading and hasError both true. A sealed state class makes that impossible."],
            ["Several developers changing one screen", "explicit events start to pay for themselves."],
        ] },
        { type: "p", text: "Moving is gradual: BlocProvider is built on Provider, so both can live in one app while you migrate a feature at a time." },
    ],
};

export default post;
