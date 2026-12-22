#include <iostream>

int main() {
    int first = 0;
    int last = 0;
    std::cin >> first >> last;

    for (int minute = first; minute <= last; minute += 10) {
        std::cout << "Minute " << minute << "\n";
    }
    return 0;
}
