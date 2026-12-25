#include <iostream>
#include <vector>

int main() {
    int stations = 0;
    std::cin >> stations;
    std::vector<std::vector<int>> next_to(stations);
    int a = 0;
    int b = 0;
    while (std::cin >> a >> b) {
        next_to[a].push_back(b);
        next_to[b].push_back(a);
    }
    for (int i = 0; i < stations; ++i) {
        std::cout << i << ":";
        for (int other : next_to[i]) {
            std::cout << " " << other;
        }
        std::cout << "\n";
    }
    return 0;
}
