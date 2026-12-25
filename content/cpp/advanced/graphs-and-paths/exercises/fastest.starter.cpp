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
    std::cout << "no way\n";
    return 0;
}
