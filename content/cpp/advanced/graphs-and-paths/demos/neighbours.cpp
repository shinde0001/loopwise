#include <iostream>
#include <string>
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
    for (std::size_t i = 0; i < names.size(); ++i) {
        std::cout << names[i] << ":";
        for (const Cable& c : cables[i]) {
            std::cout << " " << names[c.to] << " (" << c.minutes << ")";
        }
        std::cout << "\n";
    }
    return 0;
}
