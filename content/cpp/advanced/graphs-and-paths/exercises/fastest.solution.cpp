#include <functional>
#include <iostream>
#include <queue>
#include <utility>
#include <vector>

struct Cable {
    int to = 0;
    int minutes = 0;
};

int main() {
    int stations = 0;
    int from = 0;
    int to = 0;
    std::cin >> stations >> from >> to;
    std::vector<std::vector<Cable>> cables(stations);
    int a = 0;
    int b = 0;
    int m = 0;
    while (std::cin >> a >> b >> m) {
        cables[a].push_back(Cable{b, m});
        cables[b].push_back(Cable{a, m});
    }
    const int far = 1000000000;
    std::vector<int> best(stations, far);
    std::priority_queue<std::pair<int, int>, std::vector<std::pair<int, int>>, std::greater<>> next;
    best[from] = 0;
    next.push({0, from});
    while (!next.empty()) {
        int minutes = next.top().first;
        int station = next.top().second;
        next.pop();
        if (minutes > best[station]) {
            continue;
        }
        for (const Cable& c : cables[station]) {
            if (minutes + c.minutes < best[c.to]) {
                best[c.to] = minutes + c.minutes;
                next.push({best[c.to], c.to});
            }
        }
    }
    if (best[to] == far) {
        std::cout << "no way\n";
    } else {
        std::cout << best[to] << " minutes\n";
    }
    return 0;
}
