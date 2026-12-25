#include <iostream>
#include <memory>
#include <string>

class Forecast {
public:
    explicit Forecast(int wind) : wind_(wind) {}
    ~Forecast() { std::cout << "Forecast " << wind_ << " gone\n"; }
    int wind() const { return wind_; }

private:
    int wind_;
};

class Screen {
public:
    void take(int wind) { wind_ = wind; }
    std::string text() const { return std::to_string(wind_); }

private:
    int wind_ = 0;
};

int main() {
    int current = 0;
    Screen top;
    Screen bottom;
    std::string word;
    while (std::cin >> word) {
        if (word == "new") {
            std::cin >> current;
        } else if (word == "top") {
            top.take(current);
        } else if (word == "bottom") {
            bottom.take(current);
        } else if (word == "show") {
            std::cout << "top: " << top.text() << ", bottom: " << bottom.text() << "\n";
        }
    }
    return 0;
}
