#include <iostream>

int main() {
    int card = 0;
    int train = 0;
    int test = 0;
    while (std::cin >> card) {
        bool is_test = card % 5 == 0;
        std::cout << "card " << card << (is_test ? " test" : " train") << "\n";
        if (is_test) {
            test++;
        } else {
            train++;
        }
    }
    std::cout << "train " << train << ", test " << test << "\n";
    return 0;
}
