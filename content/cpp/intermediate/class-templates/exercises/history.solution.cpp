#include <iostream>
#include <string>
#include <vector>

template <typename T>
class History {
public:
    explicit History(const T& start) { values_.push_back(start); }

    void set(const T& value) { values_.push_back(value); }
    bool undo() {
        if (values_.size() < 2) {
            return false;
        }
        values_.pop_back();
        return true;
    }
    const T& now() const { return values_.back(); }

private:
    std::vector<T> values_;
};

int main() {
    History<int> speed(0);
    History<std::string> mode("stopped");
    std::string order = "";
    while (std::cin >> order) {
        if (order == "set") {
            std::string what = "";
            std::cin >> what;
            if (what == "speed") {
                int value = 0;
                std::cin >> value;
                speed.set(value);
            } else {
                std::string value = "";
                std::cin >> value;
                mode.set(value);
            }
        } else if (order == "undo") {
            std::string what = "";
            std::cin >> what;
            bool done = (what == "speed") ? speed.undo() : mode.undo();
            if (!done) {
                std::cout << "nothing to undo\n";
            }
        } else if (order == "show") {
            std::cout << "speed " << speed.now() << ", mode " << mode.now() << "\n";
        }
    }
    return 0;
}
