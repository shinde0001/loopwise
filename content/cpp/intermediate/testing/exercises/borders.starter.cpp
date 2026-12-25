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

std::string level(int wind) {
    if (wind > 60) {
        return "stop";
    }
    if (wind >= 40) {
        return "slow";
    }
    return "normal";
}

int main() {
    Checker t;
    t.check<std::string>("level(10)", level(10), "normal");
    t.check<std::string>("level(50)", level(50), "slow");
    t.check<std::string>("level(75)", level(75), "stop");
    t.summary();
    return 0;
}
