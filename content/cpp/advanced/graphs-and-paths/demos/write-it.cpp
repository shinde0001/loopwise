#include <iostream>
#include <queue>
#include <string>
#include <vector>

int main() {
    std::vector<std::string> names = {"Valley", "Lake", "Saddle", "Ridge"};
    std::vector<std::vector<int>> next_to = {{1}, {0, 2}, {1}, {}};
    std::vector<int> cables(names.size(), -1);
    std::vector<int> came_from(names.size(), -1);
    std::queue<int> waiting;
    cables[0] = 0;
    waiting.push(0);
    while (!waiting.empty()) {
        int station = waiting.front();
        waiting.pop();
        for (int other : next_to[station]) {
            if (cables[other] == -1) {
                cables[other] = cables[station] + 1;
                came_from[other] = station;
                waiting.push(other);
            }
        }
    }
    for (std::size_t i = 0; i < names.size(); ++i) {
        if (cables[i] == -1) {
            std::cout << names[i] << ": cannot be reached\n";
        } else {
            std::cout << names[i] << ": " << cables[i] << " cables, from " << (came_from[i] == -1 ? "here" : names[came_from[i]]) << "\n";
        }
    }
    return 0;
}
