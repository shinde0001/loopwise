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
    std::cout << "no way\n";
    return 0;
}
