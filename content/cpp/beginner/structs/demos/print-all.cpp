#include <iostream>

struct Cabin {
    int number = 0;
    int guests = 0;
};

int main() {
    Cabin c{4, 10};
    std::cout << c << "\n";
    return 0;
}
