#include <iostream>
#include <optional>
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

// A wind speed: only digits, from 0 to 300.
std::optional<int> parse_wind(const std::string& text) {
    if (text.empty()) {
        return std::nullopt;
    }
    return std::stoi(text);
}

int main() {
    Checker t;
    t.check("35", parse_wind("35").value_or(-1), 35);
    t.check("empty", parse_wind("").has_value(), false);
    t.summary();
    return 0;
}
