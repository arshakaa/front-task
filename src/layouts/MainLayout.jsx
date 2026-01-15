import { useDisclosure } from "@chakra-ui/react";
import Header from "../components/header/Header";
import MobileMenuDrawer from "../components/header/MobileMenuDrawer";

export default function Layout({ children, query, onQueryChange }) {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <Header
        query={query}
        onQueryChange={onQueryChange}
        onOpenMenu={onOpen}
      />

      <MobileMenuDrawer isOpen={isOpen} onClose={onClose} />

      {children}
    </>
  );
}
