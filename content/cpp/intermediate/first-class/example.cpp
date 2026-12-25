#include <iostream>

class Cabin {
public:
    bool board(int count) {
        if (count < 1 || guests_ + count > seats_) {
            return false;
        }
        guests_ += count;
        return true;
    }
    bool leave(int count) {
        if (count < 1 || count > guests_) {
            return false;
        }
        guests_ -= count;
        return true;
    }
    int guests() {
        return guests_;
    }

private:
    int guests_ = 0;
    int seats_ = 8;
};

int main() {
    Cabin c;
    c.board(2);
    if (!c.leave(7)) {
        std::cout << "Refused: only " << c.guests() << " on board\n";
    }
    std::cout << c.guests() << " guests\n";
    return 0;
}
