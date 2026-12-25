#include <iostream>
#include <memory>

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

void walk(const Node* node) {
    if (!node) {
        return;
    }
    walk(node->smaller.get());
    std::cout << node->key << " ";
    walk(node->larger.get());
}

int main() {
    std::unique_ptr<Node> root;
    for (int key : {50, 30, 70, 20, 40, 60, 80}) {
        insert(root, key);
    }
    std::cout << "Looks to find 60: " << looks_to_find(root.get(), 60) << "\n";
    std::cout << "Looks to find 55: " << looks_to_find(root.get(), 55) << "\n";
    std::cout << "In order: ";
    walk(root.get());
    std::cout << "\n";
    return 0;
}
