#include <iostream>
#include <queue>
#include <vector>

int main() {
    int stations = 0;
    int from = 0;
    int to = 0;
    std::cin >> stations >> from >> to;
    std::vector<std::vector<int>> next_to(stations);
    int a = 0;
    int b = 0;
    while (std::cin >> a >> b) {
        next_to[a].push_back(b);
        next_to[b].push_back(a);
    }
    std::vector<int> cables(stations, -1);
    std::queue<int> waiting;
    cables[from] = 0;
    waiting.push(from);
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
    if (cables[to] == -1) {
        std::cout << "no way\n";
    } else {
        std::cout << cables[to] << " cables\n";
    }
    return 0;
}
