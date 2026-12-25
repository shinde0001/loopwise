#include <iostream>

class Cabin {
public:
    explicit Cabin(int number) : number_(number) {}
    Cabin(int number, int seats) : number_(number), seats_(seats) {}

    int seats() {
        return seats_;
    }

private:
    int number_ = 0;
    int seats_ = 8;
};

int main() {
    Cabin usual(7);
    Cabin big(4, 40);
    std::cout << usual.seats() << " and " << big.seats() << " seats\n";
    return 0;
}
