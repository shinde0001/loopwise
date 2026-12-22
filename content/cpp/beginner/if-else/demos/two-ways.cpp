#include <iostream>

int main() {
    int load = 2460;

    if (load > 2400) {
        std::cout << "Too heavy\n";
        std::cout << "Somebody must get out\n";
    } else {
        std::cout << "Close the door\n";
    }

    std::cout << "Next car\n";

    return 0;
}
