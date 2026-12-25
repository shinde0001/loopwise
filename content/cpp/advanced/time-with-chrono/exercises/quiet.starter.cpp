#include <iostream>
#include <string>

bool too_quiet(int quiet, int limit) {
    return quiet > limit;
}

int main() {
    int limit = 0;
    std::cin >> limit;
    std::string station;
    int quiet = 0;
    while (std::cin >> station >> quiet) {
        if (too_quiet(quiet, limit)) {
            std::cout << station << ": quiet for " << quiet << " min\n";
        } else {
            std::cout << station << ": ok\n";
        }
    }
    return 0;
}
