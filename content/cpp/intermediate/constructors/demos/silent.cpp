#include <iostream>

class Cabin {
public:
    Cabin(int number) : number_(number) {}

    int number() {
        return number_;
    }
    int seats() {
        return seats_;
    }

private:
    int number_ = 0;
    int seats_ = 8;
};

void report(Cabin c) {
    std::cout << "Cabin " << c.number() << ": " << c.seats() << " seats\n";
}

int main() {
    int wind = 40;
    report(wind);
    return 0;
}
