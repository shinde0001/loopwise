#include <iostream>

class Lift {
public:
    Lift(int length, int speed) : length_(length), speed_(speed) {}

    int length() const {
        return length_;
    }
    int seconds() const {
        return length_ / speed_;
    }

private:
    int length_ = 0;
    int speed_ = 1;
};

void print(const Lift& l) {
    std::cout << l.length() << " m in " << l.seconds() << " s\n";
}

int main() {
    int length = 0;
    int speed = 0;
    while (std::cin >> length >> speed) {
        Lift l(length, speed);
        print(l);
    }
    return 0;
}
