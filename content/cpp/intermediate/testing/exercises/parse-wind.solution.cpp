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
    if (text.empty() || text.size() > 3) {
        return std::nullopt;
    }
    for (char c : text) {
        if (c < '0' || c > '9') {
            return std::nullopt;
        }
    }
    int value = std::stoi(text);
    if (value > 300) {
        return std::nullopt;
    }
    return value;
}

int main() {
    Checker t;
    t.check("35", parse_wind("35").value_or(-1), 35);
    t.check("empty", parse_wind("").has_value(), false);
    t.check("0", parse_wind("0").value_or(-1), 0);
    t.check("x", parse_wind("x").has_value(), false);
    t.check("-3", parse_wind("-3").has_value(), false);
    t.check("35km", parse_wind("35km").has_value(), false);
    t.check("301", parse_wind("301").has_value(), false);
    t.check("99999999999", parse_wind("99999999999").has_value(), false);
    t.summary();
    return 0;
}
