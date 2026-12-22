#include <iostream>
#include <string>

void add_entry(std::string log, const std::string& entry) {
    log = log + entry + "; ";
}

int main() {
    std::string log = "";
    add_entry(log, "8:00 open");
    add_entry(log, "8:05 car 1");
    std::cout << "Log: " << log << "\n";
    return 0;
}
