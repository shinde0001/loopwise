#include <iostream>
#include <vector>

int main() {
    std::vector<int> winds;
    int w = 0;
    while (std::cin >> w) {
        winds.push_back(w);
    }
    int shown = 0;
    for (int x : winds) {
        if (x > 40) {
            if (shown < 3) {
                std::cout << x * 36 / 10 << " km/h\n";
                ++shown;
            }
        }
    }
    return 0;
}
