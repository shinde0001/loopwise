#include <iostream>

int main() {
    char platform = 'A';
    int code = platform;
    platform = platform + 1;
    std::cout << platform << " " << code << "\n";

    return 0;
}
