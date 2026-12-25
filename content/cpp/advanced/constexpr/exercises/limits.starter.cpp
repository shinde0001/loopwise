#include <iostream>

const int wind_limit = 60;
const int gust_limit = 80;

int main() {
    int wind = 0;
    while (std::cin >> wind) {
        if (wind > gust_limit) {
            std::cout << wind << ": stop at once\n";
        } else if (wind > wind_limit) {
            std::cout << wind << ": slow\n";
        } else {
            std::cout << wind << ": go\n";
        }
    }
    return 0;
}
