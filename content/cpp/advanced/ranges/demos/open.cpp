#include <iostream>
#include <vector>

int main() {
    std::vector<int> winds = {12, 45, 30, 52, 41, 8, 60, 47};
    int shown = 0;
    for (int w : winds) {
        if (w > 40) {
            if (shown < 3) {
                std::cout << w * 36 / 10 << " km/h\n";
                ++shown;
            }
        }
    }
    return 0;
}
