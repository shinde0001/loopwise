// The number of passengers is printed twice on a ticket. No model is needed to compare them.
fn counts_agree(first: i32, second: i32) -> bool {
    first == second && first > 0
}

fn main() {
    for (first, second) in [(3, 3), (3, 8)] {
        println!("{} and {}: {}", first, second, if counts_agree(first, second) { "let them board" } else { "ask the passenger" });
    }
}
