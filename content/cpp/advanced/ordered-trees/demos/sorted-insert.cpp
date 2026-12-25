#include <iostream>
#include <memory>
#include <set>

struct Node {
    int key = 0;
    std::unique_ptr<Node> smaller;
    std::unique_ptr<Node> larger;
};

void insert(std::unique_ptr<Node>& place, int key) {
    if (!place) {
        place = std::make_unique<Node>();
        place->key = key;
    } else if (key < place->key) {
        insert(place->smaller, key);
    } else if (key > place->key) {
        insert(place->larger, key);
    }
}

int looks_to_find(const Node* node, int key) {
    int looks = 0;
    while (node) {
        ++looks;
        if (key == node->key) {
            return looks;
        }
        node = key < node->key ? node->smaller.get() : node->larger.get();
    }
    return looks;
}

int compared = 0;

struct CountedLess {
    bool operator()(int a, int b) const {
        ++compared;
        return a < b;
    }
};

int main() {
    std::unique_ptr<Node> root;
    std::set<int, CountedLess> balanced;
    for (int key = 1; key <= 1000; ++key) {
        insert(root, key);
        balanced.insert(key);
    }
    std::cout << "Own tree, looks to find 1000: " << looks_to_find(root.get(), 1000) << "\n";
    compared = 0;
    bool there = balanced.contains(1000);
    std::cout << "std::set, comparisons to find 1000: " << compared << " (found: " << (there ? "yes" : "no") << ")\n";
    return 0;
}
