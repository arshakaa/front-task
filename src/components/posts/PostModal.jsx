import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Text,
} from "@chakra-ui/react";

export default function PostModal({ post, onClose }) {
  const { title, text } = post || {};
  
  return (
    <Modal isOpen={!!post} onClose={onClose} isCentered>
      <ModalOverlay />
      <ModalContent>
        <ModalHeader textAlign="center">{title}</ModalHeader>
        <ModalCloseButton />
        <ModalBody p="1rem">
          <Text>{text}</Text>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
