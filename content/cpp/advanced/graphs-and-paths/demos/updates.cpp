#include <functional>
#include <iostream>
#include <queue>
#include <string>
#include <utility>
#include <vector>

struct Cable {
    int to = 0;
    int minutes = 0;
};

int main() {
    std::vector<std::string> names = {"Valley", "Lake", "Saddle", "Summit", "Glacier"};
    std::vector<std::vector<Cable>> cables(names.size());
    std::vector<std::vector<int>> list = {{0, 1, 6}, {0, 2, 15}, {1, 2, 5}, {1, 3, 20}, {2, 3, 7}, {3, 4, 4}};
    for (const auto& c : list) {
        cables[c[0]].push_back(Cable{c[1], c[2]});
        cables[c[1]].push_back(Cable{c[0], c[2]});
    }
    std::vector<int> best(names.size(), 1000000);
    std::priority_queue<std::pair<int, int>, std::vector<std::pair<int, int>>, std::greater<>> next;
    best[0] = 0;
    next.push({0, 0});
    while (!next.empty()) {
        int minutes = next.top().first;
        int station = next.top().second;
        next.pop();
        if (minutes > best[station]) {
            std::cout << "skip old " << names[station] << " (" << minutes << ")\n";
            continue;
        }
        std::cout << "take " << names[station] << " (" << minutes << ")\n";
        for (const Cable& c : cables[station]) {
            if (minutes + c.minutes < best[c.to]) {
                best[c.to] = minutes + c.minutes;
                std::cout << "    " << names[c.to] << ": now " << best[c.to] << "\n";
                next.push({best[c.to], c.to});
            }
        }
    }
    return 0;
}
