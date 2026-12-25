#include <iostream>

struct Cabin {
    int number_ = 0;
    explicit Cabin(int number) : number_(number) {
        std::cout << "Cabin " << number_ << ": hello\n";
    }
    ~Cabin() {
        std::cout << "Cabin " << number_ << ": goodbye\n";
    }
};

struct Station {
    Cabin up_;
    Cabin down_;
    Station() : up_(1), down_(2) {
        std::cout << "Station: hello\n";
    }
    ~Station() {
        std::cout << "Station: goodbye\n";
    }
};

int main() {
    Station s;
    std::cout << "Working\n";
    return 0;
}
