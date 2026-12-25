#include <iostream>
#include <queue>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> names = {"Valley", "Lake", "Saddle", "Summit", "Glacier"};
    std::vector<std::vector<int>> next_to = {{1, 2}, {0, 2, 3}, {0, 1, 3}, {1, 2, 4}, {3}};
    std::vector<int> cables(names.size(), -1);
    std::queue<int> waiting;
    cables[0] = 0;
    waiting.push(0);
    while (!waiting.empty()) {
        int station = waiting.front();
        waiting.pop();
        for (int other : next_to[station]) {
            if (cables[other] == -1) {
                cables[other] = cables[station] + 1;
                waiting.push(other);
            }
        }
    }
    for (std::size_t i = 0; i < names.size(); ++i) {
        std::cout << names[i] << ": " << cables[i] << " cables\n";
    }
    return 0;
}
