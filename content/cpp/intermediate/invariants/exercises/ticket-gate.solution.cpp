#include <cassert>
#include <iostream>
#include <string>

class Tickets {
public:
    explicit Tickets(int capacity) : capacity_(capacity) {
        assert(valid());
    }

    bool sell(int count) {
        if (count < 1 || sold_ + count > capacity_) {
            return false;
        }
        sold_ += count;
        assert(valid());
        return true;
    }
    bool use(int count) {
        if (count < 1 || used_ + count > sold_) {
            return false;
        }
        used_ += count;
        assert(valid());
        return true;
    }
    bool refund(int count) {
        if (count < 1 || count > sold_ - used_) {
            return false;
        }
        sold_ -= count;
        assert(valid());
        return true;
    }
    int sold() const {
        return sold_;
    }
    int used() const {
        return used_;
    }

private:
    bool valid() const {
        return capacity_ >= 1 && 0 <= used_ && used_ <= sold_ && sold_ <= capacity_;
    }
    int capacity_ = 1;
    int sold_ = 0;
    int used_ = 0;
};

int main() {
    Tickets tickets(50);
    std::string order;
    int count = 0;
    while (std::cin >> order >> count) {
        bool done = false;
        if (order == "sell") {
            done = tickets.sell(count);
        } else if (order == "use") {
            done = tickets.use(count);
        } else if (order == "refund") {
            done = tickets.refund(count);
        }
        if (done) {
            std::cout << "sold " << tickets.sold() << ", used " << tickets.used() << "\n";
        } else {
            std::cout << "Refused\n";
        }
    }
    return 0;
}
