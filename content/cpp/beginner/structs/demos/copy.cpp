#include <iostream>
#include <string>

struct Cabin {
    int number = 0;
    int guests = 0;
};

int main() {
    Cabin a{4, 10};
    Cabin b = a;
    b.number = 5;
    b.guests = b.guests + 2;
    std::cout << a.number << ": " << a.guests << "\n";
    std::cout << b.number << ": " << b.guests << "\n";
    return 0;
}
