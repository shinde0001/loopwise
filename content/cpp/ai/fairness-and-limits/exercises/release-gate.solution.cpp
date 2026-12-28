#include <iostream>

int main() {
    const int fewest = 30;
    const float needed = 95.0f;
    const float largest_gap = 3.0f;
    int cards = 0;
    int right = 0;
    int groups = 0;
    float best = 0;
    float worst = 100;
    bool too_few = false;
    while (std::cin >> cards >> right) {
        ++groups;
        if (cards < fewest) {
            too_few = true;
            continue;
        }
        float percent = 100.0f * static_cast<float>(right) / static_cast<float>(cards);
        if (percent > best) {
            best = percent;
        }
        if (percent < worst) {
            worst = percent;
        }
    }
    if (groups == 0 || too_few) {
        std::cout << "collect more cards\n";
    } else if (worst < needed) {
        std::cout << "stop: a group is below 95 percent\n";
    } else if (best - worst > largest_gap) {
        std::cout << "stop: the gap is too large\n";
    } else {
        std::cout << "release\n";
    }
    return 0;
}
