#include <iostream>
#include <stdexcept>
#include <string>

class Checker {
public:
    template <typename T>
    void check(const std::string& what, const T& got, const T& expected) {
        count_++;
        if (!(got == expected)) {
            failed_++;
            std::cout << "FAIL " << what << ": got " << got << ", expected " << expected << "\n";
        }
    }
    void summary() const {
        std::cout << count_ << " checks, " << failed_ << " failed\n";
    }

private:
    int count_ = 0;
    int failed_ = 0;
};

// The seats that are still free in a cabin.
int seats_left(int seats, int guests) {
    if (guests < 0) {
        throw std::invalid_argument("guests below 0");
    }
    if (guests >= seats) {
        return 0;
    }
    return seats - guests;
}

int main() {
    Checker t;
    t.check("empty cabin", seats_left(8, 0), 8);
    t.check("some guests", seats_left(8, 3), 5);
    t.check("small cabin", seats_left(4, 1), 3);
    t.check("full", seats_left(8, 8), 0);
    t.check("too many", seats_left(8, 11), 0);
    bool refused = false;
    try {
        seats_left(8, -2);
    } catch (const std::invalid_argument&) {
        refused = true;
    }
    t.check("guests below 0 are refused", refused, true);
    t.summary();
    return 0;
}
