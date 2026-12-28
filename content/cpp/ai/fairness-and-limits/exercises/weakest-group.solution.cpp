#include <iomanip>
#include <iostream>

int main() {
    int cards = 0;
    int right = 0;
    int group = 0;
    int weakest = 0;
    float lowest = 101;
    std::cout << std::fixed << std::setprecision(1);
    while (std::cin >> cards >> right) {
        ++group;
        if (cards < 30) {
            std::cout << "group " << group << ": only " << cards << " cards, too few to say\n";
            continue;
        }
        float percent = 100.0f * static_cast<float>(right) / static_cast<float>(cards);
        if (percent < lowest) {
            lowest = percent;
            weakest = group;
        }
    }
    if (weakest == 0) {
        std::cout << "no result\n";
    } else {
        std::cout << "weakest: group " << weakest << " with " << lowest << " percent\n";
    }
    return 0;
}
