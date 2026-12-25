#include <iostream>
#include <queue>

int main() {
    std::priority_queue<int> waiting;
    for (int x : {4, 9, 2}) {
        waiting.push(x);
    }
    std::priority_queue<int> copy = waiting;
    while (!copy.empty()) {
        std::cout << copy.top() << " ";
        copy.pop();
    }
    std::cout << "\nStill waiting: " << waiting.size() << "\n";
    return 0;
}
