#include <iostream>

class Cabin {
public:
    Cabin(int number, int seats) : number_(number), seats_(seats) {}

    bool operator==(const Cabin& other) const = default;

private:
    int number_ = 0;
    int seats_ = 1;
};

int main() {
    std::cout << (Cabin(4, 40) == Cabin(4, 40)) << (Cabin(4, 40) == Cabin(4, 8)) << "\n";
    return 0;
}
