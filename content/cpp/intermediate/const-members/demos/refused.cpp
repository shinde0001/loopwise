#include <iostream>

class Cabin {
public:
    Cabin(int number, int seats) : number_(number), seats_(seats) {}

    int number() {
        return number_;
    }
    int free_seats() {
        return seats_;
    }

private:
    int number_ = 0;
    int seats_ = 0;
};

void report(const Cabin& c) {
    std::cout << "Cabin " << c.number() << ": " << c.free_seats() << " free\n";
}

int main() {
    Cabin big(4, 40);
    report(big);
    return 0;
}
