#include <iostream>
#include <vector>

int main() {
    std::vector<int> front;
    std::vector<int> back;
    long long front_moves = 0;
    for (int i = 0; i < 1000; ++i) {
        front_moves += static_cast<long long>(front.size());
        front.insert(front.begin(), i);
        back.push_back(i);
    }
    std::cout << "Elements moved by insert at the front: " << front_moves << "\n";
    std::cout << "Same elements: " << (front.size() == back.size() ? "yes" : "no") << "\n";
    return 0;
}
