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
    }
    for (int i = 0; i < stations; ++i) {
        std::cout << i << ": " << next_to[i].size() << "\n";
    }
    return 0;
}
