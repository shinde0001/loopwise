#include <iostream>

int main() {
    int wind = 0;
    int count = 0;
    while (std::cin >> wind) {
        count++;
    }
    std::cout << count << " readings\n";
    return 0;
}
