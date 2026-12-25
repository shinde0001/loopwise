#include <iostream>

const int wind_limit = 600;

int main() {
    std::cout << "The program starts.\n";
    if (wind_limit > 100) {
        std::cout << "error: the wind limit " << wind_limit << " is far too high\n";
        return 0;
    }
    std::cout << "limit " << wind_limit << "\n";
    return 0;
}
