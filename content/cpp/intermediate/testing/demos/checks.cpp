#include <iostream>
#include <stdexcept>
#include <string>

int fee(int age, bool evening) {
    if (age < 0) {
        throw std::invalid_argument("age below 0");
    }
    if (age < 6) {
        return 0;
    }
    if (age <= 16) {
        return 10;
    }
    if (evening) {
        return 15;
    }
    return 20;
}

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

int main() {
    Checker t;
    t.check("fee(3, day)", fee(3, false), 0);
    t.check("fee(10, day)", fee(10, false), 10);
    t.check("fee(16, day)", fee(16, false), 20);
    t.check("fee(30, day)", fee(30, false), 20);
    t.check("fee(30, evening)", fee(30, true), 15);
    t.summary();
    return 0;
}
