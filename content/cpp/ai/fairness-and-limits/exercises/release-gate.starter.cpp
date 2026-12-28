#include <iostream>

int main() {
    int cards = 0;
    int right = 0;
    int groups = 0;
    int all_cards = 0;
    int all_right = 0;
    while (std::cin >> cards >> right) {
        ++groups;
        all_cards += cards;
        all_right += right;
    }
    float average = groups == 0 ? 0 : 100.0f * static_cast<float>(all_right) / static_cast<float>(all_cards);
    if (average >= 95) {  // Not finished: only the average counts.
        std::cout << "release\n";
    } else {
        std::cout << "stop\n";
    }
    return 0;
}
