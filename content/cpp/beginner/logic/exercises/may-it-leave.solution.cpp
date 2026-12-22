#include <iostream>

int main() {
    int wind = 0;
    int load = 0;
    std::cin >> wind >> load;

    if (wind <= 60 && load <= 2400) {
        std::cout << "Drive\n";
    } else {
        std::cout << "Wait\n";
    }

    return 0;
}
