#include <iostream>
#include <string>

class Cabin {
public:
    explicit Cabin(int seats) : seats_(seats) {}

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
    bool refit(int seats) {
        if (seats < 1 || seats < guests_) {
            return false;
        }
        seats_ = seats;
        return true;
    }
    int seats() const {
        return seats_;
    }
    int guests() const {
        return guests_;
    }

private:
    int seats_ = 1;
    int guests_ = 0;
};

int main() {
    Cabin c(8);
    std::string order;
    int count = 0;
    while (std::cin >> order >> count) {
        bool done = false;
        if (order == "board") {
            done = c.board(count);
        } else if (order == "leave") {
            done = c.leave(count);
        } else if (order == "refit") {
            done = c.refit(count);
        }
        if (done) {
            std::cout << c.seats() << " seats, " << c.guests() << " guests\n";
        } else {
            std::cout << "Refused\n";
        }
    }
    return 0;
}
