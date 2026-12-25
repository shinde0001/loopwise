#include <iostream>
#include <string>
#include <utility>
#include <vector>

class Shift {
public:
    void add(std::string name) { names_.push_back(name); }
    std::size_t size() const { return names_.size(); }

private:
    std::vector<std::string> names_;
};

int main() {
    Shift morning;
    morning.add("Edda");
    morning.add("Rafael");
    Shift evening = morning;
    evening.add("Kofi");
    std::vector<Shift> week;
    week.push_back(std::move(morning));
    std::cout << "evening: " << evening.size() << "\n";
    std::cout << "in the week: " << week[0].size() << "\n";
    morning = Shift();
    morning.add("Ana");
    std::cout << "new morning: " << morning.size() << "\n";
    return 0;
}
