fn last(list: &[u32]) -> Option<u32> {
    if list.is_empty() {
        return None;
    }
    // SAFETY: the list is not empty, so its last place is len - 1.
    Some(unsafe { *list.get_unchecked(list.len() - 1) })
}

fn main() {
    println!("{:?}", last(&[450, 600, 700]));
    println!("{:?}", last(&[]));
}
