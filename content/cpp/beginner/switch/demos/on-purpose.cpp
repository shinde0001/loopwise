#include <iostream>

int main() {
    int alarm = 2;

    switch (alarm) {
        case 2:
            std::cout << "Stop all the cars\n";
            [[fallthrough]];
        case 1:
            std::cout << "Call Edda\n";
            break;
        default:
            std::cout << "No alarm\n";
            break;
    }

    return 0;
}
