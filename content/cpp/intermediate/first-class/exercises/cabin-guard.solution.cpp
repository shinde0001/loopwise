#include <iostream>
#include <string>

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
    std::string order;
    int count = 0;
    while (std::cin >> order >> count) {
        bool done = false;
        if (order == "board") {
            done = c.board(count);
        } else if (order == "leave") {
            done = c.leave(count);
        }
        if (done) {
            std::cout << "Cabin: " << c.guests() << " guests\n";
        } else {
            std::cout << "Refused\n";
        }
    }
    return 0;
}
