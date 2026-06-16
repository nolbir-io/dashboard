import { useTranslation } from "react-i18next"
import { RouteFocusModal } from "../../../components/modals"
import { useRegions } from "../../../hooks/api"
import { usePricePreferences } from "../../../hooks/api/price-preferences"
import { useSalesChannels } from "../../../hooks/api/sales-channels"
import { useShippingProfiles } from "../../../hooks/api/shipping-profiles"
import { useStore } from "../../../hooks/api/store"
import { ProductCreateForm } from "./components/product-create-form/product-create-form"

export const ProductCreate = () => {
  const { t } = useTranslation()

  const {
    store,
    isPending: isStorePending,
    isError: isStoreError,
    error: storeError,
  } = useStore()

  const {
    regions,
    isPending: isRegionsPending,
    isError: isRegionsError,
    error: regionsError,
  } = useRegions({ limit: 9999 })

  const {
    price_preferences,
    isPending: isPricePreferencesPending,
    isError: isPricePreferencesError,
    error: pricePreferencesError,
  } = usePricePreferences({
    limit: 9999,
  })

  const {
    shipping_profiles,
    isPending: isShippingProfilesPending,
    isError: isShippingProfilesError,
    error: shippingProfilesError,
  } = useShippingProfiles({ limit: 1 })

  const {
    sales_channels,
    isPending: isSalesChannelsPending,
    isError: isSalesChannelsError,
    error: salesChannelsError,
  } = useSalesChannels({ limit: 1 })

  const ready =
    !!store &&
    !isStorePending &&
    !!regions &&
    !isRegionsPending &&
    !!price_preferences &&
    !isPricePreferencesPending &&
    !!shipping_profiles &&
    !isShippingProfilesPending &&
    !!sales_channels &&
    !isSalesChannelsPending

  if (isStoreError) {
    throw storeError
  }

  if (isRegionsError) {
    throw regionsError
  }

  if (isPricePreferencesError) {
    throw pricePreferencesError
  }

  if (isShippingProfilesError) {
    throw shippingProfilesError
  }

  if (isSalesChannelsError) {
    throw salesChannelsError
  }

  const defaultShippingProfile = shipping_profiles?.[0]
  const defaultSalesChannel = sales_channels?.[0]

  return (
    <RouteFocusModal>
      <RouteFocusModal.Title asChild>
        <span className="sr-only">{t("products.create.title")}</span>
      </RouteFocusModal.Title>
      <RouteFocusModal.Description asChild>
        <span className="sr-only">{t("products.create.description")}</span>
      </RouteFocusModal.Description>
      {ready && (
        <ProductCreateForm
          store={store}
          pricePreferences={price_preferences}
          regions={regions}
          defaultShippingProfile={defaultShippingProfile}
          defaultSalesChannel={defaultSalesChannel}
        />
      )}
    </RouteFocusModal>
  )
}

