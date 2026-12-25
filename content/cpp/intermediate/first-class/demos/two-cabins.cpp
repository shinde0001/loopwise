#include <iostream>

class Cabin {
public:
    void board(int count) {
        guests_ += count;
    }
    int guests() {
        return guests_;
    }

private:
    int guests_ = 0;
};

int main() {
    Cabin a;
    Cabin b;
    a.board(3);
    b.board(1);
    a.board(2);
    std::cout << "a: " << a.guests() << ", b: " << b.guests() << "\n";
    return 0;
}
